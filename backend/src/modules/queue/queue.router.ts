import { Router } from 'express';
import { getRepository } from 'typeorm';
import { QueueItem } from '../../entities/queue.entity';
const router = Router();

router.get('/', async (req, res) => {
  const repo = getRepository(QueueItem);
  const list = await repo.find({ order: { queueNumber: 'ASC' } });
  res.json(list);
});

router.post('/add', async (req, res) => {
  const repo = getRepository(QueueItem);
  const last = await repo.find({ order: { queueNumber: 'DESC' }, take: 1 });
  const next = last.length ? last[0].queueNumber + 1 : 1;
  const item = repo.create({ queueNumber: next, patientName: req.body.patientName });
  await repo.save(item);
  res.json(item);
});

router.put('/:id/status', async (req, res) => {
  const repo = getRepository(QueueItem);
  const id = parseInt(req.params.id);
  await repo.update(id, { status: req.body.status });
  const item = await repo.findOneBy({ id });
  res.json(item);
});

export default router;
