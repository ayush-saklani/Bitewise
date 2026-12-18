import { Router } from 'express';
import { prisma } from '../config/database.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import { createToken, hashPassword, verifyPassword } from '../utils/auth.js';
const router = Router();
const isObject = (value) => !!value && typeof value === 'object' && !Array.isArray(value);
const text = (value, max = 160) => typeof value === 'string' && value.trim().length > 0 && value.length <= max;
const number = (value, min = 0, max = 1_000_000) => typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;
const nutritionFields = ['calories', 'protein', 'carbs', 'fat', 'fiber', 'sugar', 'sodium'];
const validNutrition = (body) => nutritionFields.every((key) => body[key] === undefined || number(body[key]));
const sendError = (response, error) => {
    console.error(error);
    response.status(500).json({ error: 'An unexpected server error occurred' });
};
router.post('/auth/register', async (req, res) => {
    const body = req.body;
    if (!isObject(body) || !text(body.name, 100) || typeof body.email !== 'string' || !/^\S+@\S+\.\S+$/.test(body.email) || typeof body.password !== 'string' || body.password.length < 8 || body.password.length > 200) {
        res.status(400).json({ error: 'Provide a name, valid email, and password of at least 8 characters' });
        return;
    }
    try {
        const email = body.email.trim().toLowerCase();
        if (await prisma.user.findUnique({ where: { email } })) {
            res.status(409).json({ error: 'An account with this email already exists' });
            return;
        }
        const user = await prisma.user.create({ data: { email, displayName: body.name.trim(), passwordHash: await hashPassword(body.password) } });
        res.status(201).json({ token: createToken(user.id), user: { id: user.id, email: user.email, name: user.displayName } });
    }
    catch (error) {
        sendError(res, error);
    }
});
router.post('/auth/login', async (req, res) => {
    const body = req.body;
    if (!isObject(body) || typeof body.email !== 'string' || typeof body.password !== 'string') {
        res.status(400).json({ error: 'Email and password are required' });
        return;
    }
    try {
        const user = await prisma.user.findUnique({ where: { email: body.email.trim().toLowerCase() } });
        if (!user || !(await verifyPassword(body.password, user.passwordHash))) {
            res.status(401).json({ error: 'Invalid email or password' });
            return;
        }
        res.json({ token: createToken(user.id), user: { id: user.id, email: user.email, name: user.displayName } });
    }
    catch (error) {
        sendError(res, error);
    }
});
router.get('/foods/search', async (req, res) => {
    const query = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    if (query.length < 2 || query.length > 100) {
        res.status(400).json({ error: 'Search query must contain 2 to 100 characters' });
        return;
    }
    try {
        res.json(await prisma.food.findMany({ where: { name: { contains: query, mode: 'insensitive' } }, take: 25, orderBy: { name: 'asc' } }));
    }
    catch (error) {
        sendError(res, error);
    }
});
router.post('/foods', requireAuth, async (req, res) => {
    const body = req.body;
    if (!isObject(body) || !text(body.name, 160) || !validNutrition(body) || (body.servingGrams !== undefined && !number(body.servingGrams, 0.01, 100000))) {
        res.status(400).json({ error: 'Provide a food name and valid nutrition values' });
        return;
    }
    try {
        const food = await prisma.food.create({ data: {
                name: body.name.trim(), brand: text(body.brand, 100) ? body.brand.trim() : undefined,
                barcode: text(body.barcode, 80) ? body.barcode.trim() : undefined,
                servingName: text(body.servingName, 100) ? body.servingName.trim() : '100 g',
                servingGrams: number(body.servingGrams) ? body.servingGrams : 100,
                calories: number(body.calories) ? body.calories : 0,
                protein: number(body.protein) ? body.protein : 0, carbs: number(body.carbs) ? body.carbs : 0,
                fat: number(body.fat) ? body.fat : 0, fiber: number(body.fiber) ? body.fiber : 0,
                sugar: number(body.sugar) ? body.sugar : 0, sodium: number(body.sodium) ? body.sodium : 0,
            } });
        res.status(201).json(food);
    }
    catch (error) {
        sendError(res, error);
    }
});
router.use(requireAuth);
router.post('/food-logs', async (req, res) => {
    const body = req.body;
    if (!isObject(body) || !Array.isArray(body.items) || body.items.length < 1 || body.items.length > 100 || !body.items.every((item) => isObject(item) && text(item.foodName, 160) && number(item.quantity, 0.001, 10000) && validNutrition(item))) {
        res.status(400).json({ error: 'A food log must contain 1 to 100 valid items' });
        return;
    }
    const items = body.items;
    try {
        const log = await prisma.foodLog.create({ data: {
                userId: req.userId, mealType: text(body.mealType, 40) ? body.mealType.trim() : 'snack',
                notes: text(body.notes, 1000) ? body.notes.trim() : undefined,
                loggedAt: typeof body.loggedAt === 'string' && !Number.isNaN(Date.parse(body.loggedAt)) ? new Date(body.loggedAt) : new Date(),
                items: { create: items.map((item) => ({
                        foodId: text(item.foodId, 50) ? item.foodId : undefined,
                        foodName: item.foodName.trim(), quantity: item.quantity,
                        servingName: text(item.servingName, 100) ? item.servingName : 'serving',
                        calories: number(item.calories) ? item.calories : 0,
                        protein: number(item.protein) ? item.protein : 0, carbs: number(item.carbs) ? item.carbs : 0,
                        fat: number(item.fat) ? item.fat : 0, fiber: number(item.fiber) ? item.fiber : 0,
                        sugar: number(item.sugar) ? item.sugar : 0, sodium: number(item.sodium) ? item.sodium : 0,
                    })) },
            }, include: { items: true }, });
        res.status(201).json(log);
    }
    catch (error) {
        sendError(res, error);
    }
});
router.get('/food-logs', async (req, res) => {
    const from = typeof req.query.from === 'string' ? new Date(req.query.from) : new Date(Date.now() - 7 * 86400000);
    const to = typeof req.query.to === 'string' ? new Date(req.query.to) : new Date();
    if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime()) || from > to) {
        res.status(400).json({ error: 'Invalid date range' });
        return;
    }
    try {
        res.json(await prisma.foodLog.findMany({ where: { userId: req.userId, loggedAt: { gte: from, lte: to } }, include: { items: true }, orderBy: { loggedAt: 'desc' }, take: 500 }));
    }
    catch (error) {
        sendError(res, error);
    }
});
router.patch('/food-logs/:id', async (req, res) => {
    const body = req.body;
    if (!isObject(body) || (body.mealType !== undefined && !text(body.mealType, 40)) || (body.notes !== undefined && typeof body.notes !== 'string') || (body.items !== undefined && (!Array.isArray(body.items) || body.items.length < 1 || !body.items.every((item) => isObject(item) && text(item.foodName, 160) && number(item.quantity, 0.001, 10000) && validNutrition(item))))) {
        res.status(400).json({ error: 'Invalid food log update' });
        return;
    }
    try {
        const existing = await prisma.foodLog.findFirst({ where: { id: req.params.id, userId: req.userId } });
        if (!existing) {
            res.status(404).json({ error: 'Food log not found' });
            return;
        }
        const data = {};
        if (body.mealType !== undefined)
            data.mealType = body.mealType;
        if (body.notes !== undefined)
            data.notes = body.notes;
        if (body.items !== undefined)
            data.items = { deleteMany: {}, create: body.items.map((item) => ({ foodName: item.foodName, quantity: item.quantity, servingName: text(item.servingName, 100) ? item.servingName : 'serving', ...Object.fromEntries(nutritionFields.map((key) => [key, number(item[key]) ? item[key] : 0])) })) };
        res.json(await prisma.foodLog.update({ where: { id: existing.id }, data: data, include: { items: true } }));
    }
    catch (error) {
        sendError(res, error);
    }
});
router.delete('/food-logs/:id', async (req, res) => {
    try {
        const result = await prisma.foodLog.deleteMany({ where: { id: req.params.id, userId: req.userId } });
        if (!result.count) {
            res.status(404).json({ error: 'Food log not found' });
            return;
        }
        res.status(204).end();
    }
    catch (error) {
        sendError(res, error);
    }
});
async function dashboard(userId, from, to) {
    const logs = await prisma.foodLog.findMany({ where: { userId, loggedAt: { gte: from, lt: to } }, include: { items: true } });
    const grouped = new Map();
    for (const log of logs) {
        const date = log.loggedAt.toISOString().slice(0, 10);
        const totals = grouped.get(date) ?? { date, calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, sodium: 0 };
        for (const item of log.items)
            for (const key of ['calories', 'protein', 'carbs', 'fat', 'fiber', 'sugar', 'sodium'])
                totals[key] += item[key] * item.quantity;
        grouped.set(date, totals);
    }
    return [...grouped.values()].sort((a, b) => a.date.localeCompare(b.date));
}
router.get('/dashboard/daily', async (req, res) => {
    const day = typeof req.query.date === 'string' ? new Date(`${req.query.date}T00:00:00.000Z`) : new Date();
    if (Number.isNaN(day.getTime())) {
        res.status(400).json({ error: 'Invalid date' });
        return;
    }
    const from = new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate()));
    const to = new Date(from.getTime() + 86400000);
    try {
        const [days, user] = await Promise.all([dashboard(req.userId, from, to), prisma.user.findUnique({ where: { id: req.userId }, select: { calorieGoal: true, proteinGoal: true } })]);
        res.json({ date: from.toISOString().slice(0, 10), totals: days[0] ?? { date: from.toISOString().slice(0, 10), calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, sodium: 0 }, goals: user });
    }
    catch (error) {
        sendError(res, error);
    }
});
router.get('/dashboard/weekly', async (req, res) => {
    const end = new Date();
    const from = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate() - 6));
    try {
        res.json({ days: await dashboard(req.userId, from, new Date(from.getTime() + 7 * 86400000)) });
    }
    catch (error) {
        sendError(res, error);
    }
});
router.get('/recipes', async (req, res) => {
    try {
        res.json(await prisma.recipe.findMany({ where: { userId: req.userId }, orderBy: { createdAt: 'desc' } }));
    }
    catch (error) {
        sendError(res, error);
    }
});
router.post('/recipes', async (req, res) => {
    const body = req.body;
    if (!isObject(body) || !text(body.name, 160) || (body.servings !== undefined && !number(body.servings, 0.01, 10000)) || (body.ingredients !== undefined && !Array.isArray(body.ingredients)) || !validNutrition(body)) {
        res.status(400).json({ error: 'Provide a recipe name and valid serving and nutrition values' });
        return;
    }
    try {
        res.status(201).json(await prisma.recipe.create({ data: { userId: req.userId, name: body.name.trim(), description: text(body.description, 2000) ? body.description : undefined, servings: number(body.servings) ? body.servings : 1, calories: number(body.calories) ? body.calories : 0, protein: number(body.protein) ? body.protein : 0, carbs: number(body.carbs) ? body.carbs : 0, fat: number(body.fat) ? body.fat : 0, ingredients: (body.ingredients ?? []) } }));
    }
    catch (error) {
        sendError(res, error);
    }
});
router.post('/ai/parse-meal', async (req, res) => {
    if (!isObject(req.body) || !text(req.body.text, 2000)) {
        res.status(400).json({ error: 'Provide meal text (up to 2000 characters)' });
        return;
    }
    const textInput = req.body.text.trim();
    res.json({ status: 'needs_review', source: 'text', draft: { description: textInput, items: [], message: 'No nutrition provider is configured. Add food items and nutrition values before saving.' } });
});
router.post('/ai/parse-label', async (req, res) => {
    if (!isObject(req.body) || !text(req.body.productName, 160) || !isObject(req.body.nutrition) || !validNutrition(req.body.nutrition)) {
        res.status(400).json({ error: 'Provide a productName and nutrition object with numeric values' });
        return;
    }
    res.json({ status: 'needs_review', source: 'label', draft: { productName: req.body.productName.trim(), nutrition: req.body.nutrition } });
});
export default router;
