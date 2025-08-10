import { Router } from 'express';
import { getRepository } from 'typeorm';
import { Doctor } from '../../entities/doctor.entity';
const router = Router();

router.get('/', async (req, res) => {
  const repo = getRepository(Doctor);
  const list = await repo.find();
  res.json(list);
});

router.post('/', async (req, res) => {
  const repo = getRepository(Doctor);
  const d = repo.create(req.body);
  await repo.save(d);
  res.json(d);
});

router.put('/:id', async (req, res) => {
  const repo = getRepository(Doctor);
  const id = parseInt(req.params.id);
  await repo.update(id, req.body);
  const updated = await repo.findOneBy({ id });
  res.json(updated);
});

router.delete('/:id', async (req, res) => {
  const repo = getRepository(Doctor);
  const id = parseInt(req.params.id);
  await repo.delete(id);
  res.json({ ok: true });
});

export default router;
