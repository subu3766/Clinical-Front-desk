import { Router } from 'express';
import { getRepository } from 'typeorm';
import { Appointment } from '../../entities/appointment.entity';
const router = Router();

router.get('/', async (req, res) => {
  const repo = getRepository(Appointment);
  const list = await repo.find();
  res.json(list);
});

router.post('/book', async (req, res) => {
  const repo = getRepository(Appointment);
  const a = repo.create(req.body);
  await repo.save(a);
  res.json(a);
});

router.put('/:id', async (req, res) => {
  const repo = getRepository(Appointment);
  const id = parseInt(req.params.id);
  await repo.update(id, req.body);
  const updated = await repo.findOneBy({ id });
  res.json(updated);
});

router.delete('/:id', async (req, res) => {
  const repo = getRepository(Appointment);
  const id = parseInt(req.params.id);
  await repo.delete(id);
  res.json({ ok: true });
});

export default router;
