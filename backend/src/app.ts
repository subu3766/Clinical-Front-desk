import { Router } from 'express';
import authRouter from './modules/auth/auth.router';
import doctorsRouter from './modules/doctors/doctors.router';
import queueRouter from './modules/queue/queue.router';
import appointmentsRouter from './modules/appointments/appointments.router';

const router = Router();
router.use('/auth', authRouter);
router.use('/doctors', doctorsRouter);
router.use('/queue', queueRouter);
router.use('/appointments', appointmentsRouter);

export const App = router;
export default router;
