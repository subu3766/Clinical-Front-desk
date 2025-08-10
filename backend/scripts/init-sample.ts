import { createConnection } from 'typeorm';
import orm from '../../ormconfig.json';
import { Doctor } from '../entities/doctor.entity';
import { User } from '../entities/user.entity';
import bcrypt from 'bcrypt';

async function run(){
  const conn = await createConnection(orm);
  const docRepo = conn.getRepository(Doctor);
  const userRepo = conn.getRepository(User);
  await userRepo.save(userRepo.create({ username: 'admin', password: await bcrypt.hash('admin123',10) }));
  await docRepo.save(docRepo.create({ name: 'Dr. Priya Rao', specialization: 'General Physician', availability: 'Mon-Fri 9:00-17:00' }));
  await docRepo.save(docRepo.create({ name: 'Dr. Amit Verma', specialization: 'Pediatrics', availability: 'Tue/Thu 10:00-15:00' }));
  console.log('Seeded sample data');
  process.exit(0);
}
run();
