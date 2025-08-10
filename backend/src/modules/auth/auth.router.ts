import { Router } from 'express';
import { getRepository } from 'typeorm';
import { User } from '../../entities/user.entity';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
const router = Router();

router.post('/register', async (req, res) => {
  const repo = getRepository(User);
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const user = repo.create({ username, password: hashed });
  await repo.save(user);
  res.json({ ok: true, id: user.id });
});

router.post('/login', async (req, res) => {
  const repo = getRepository(User);
  const { username, password } = req.body;
  const user = await repo.findOne({ where: { username } });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET || 'devsecret', { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });
  res.json({ token });
});

export default router;
