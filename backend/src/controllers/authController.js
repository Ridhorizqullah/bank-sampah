const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { z } = require('zod');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const registerSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email format'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    phone_number: z.string().optional(),
});

const loginSchema = z.object({
    email: z.string().email('Invalid email format'),
    password: z.string().min(1, 'Password is required'),
});

const register = async (req, res, next) => {
    try {
        const data = registerSchema.parse(req.body);

        const existingUser = await prisma.user.findUnique({ where: { email: data.email } });
        if (existingUser) {
            return res.status(409).json({ success: false, message: 'Email already registered.' });
        }

        const hashedPassword = await bcrypt.hash(data.password, 12);

        const user = await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: hashedPassword,
                phone_number: data.phone_number || null,
                role: 'member',
            },
            select: { id: true, name: true, email: true, phone_number: true, points_balance: true, role: true, created_at: true },
        });

        const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || '7d',
        });

        res.status(201).json({ success: true, message: 'Registration successful.', data: { user, token } });
    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    try {
        const data = loginSchema.parse(req.body);

        const user = await prisma.user.findUnique({ where: { email: data.email } });
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid email or password.' });
        }

        const isPasswordValid = await bcrypt.compare(data.password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ success: false, message: 'Invalid email or password.' });
        }

        const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || '7d',
        });

        const { password: _, ...userWithoutPassword } = user;

        res.json({ success: true, message: 'Login successful.', data: { user: userWithoutPassword, token } });
    } catch (error) {
        next(error);
    }
};

const getProfile = async (req, res, next) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            select: { id: true, name: true, email: true, phone_number: true, points_balance: true, role: true, created_at: true },
        });
        res.json({ success: true, data: { user } });
    } catch (error) {
        next(error);
    }
};

const updateProfile = async (req, res, next) => {
    try {
        const updateSchema = z.object({
            name: z.string().min(2).optional(),
            phone_number: z.string().optional(),
            current_password: z.string().optional(),
            new_password: z.string().min(6).optional(),
        });

        const data = updateSchema.parse(req.body);

        if (data.new_password) {
            if (!data.current_password) {
                return res.status(400).json({ success: false, message: 'Current password is required to change password.' });
            }
            const currentUser = await prisma.user.findUnique({ where: { id: req.user.id } });
            const isValid = await bcrypt.compare(data.current_password, currentUser.password);
            if (!isValid) {
                return res.status(400).json({ success: false, message: 'Current password is incorrect.' });
            }
            data.password = await bcrypt.hash(data.new_password, 12);
        }

        const { current_password, new_password, ...updateData } = data;

        const user = await prisma.user.update({
            where: { id: req.user.id },
            data: updateData,
            select: { id: true, name: true, email: true, phone_number: true, points_balance: true, role: true },
        });

        res.json({ success: true, message: 'Profile updated.', data: { user } });
    } catch (error) {
        next(error);
    }
};

module.exports = { register, login, getProfile, updateProfile };
