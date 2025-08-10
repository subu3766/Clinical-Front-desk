import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';

@Entity()
export class Appointment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  patientName: string;

  @Column()
  doctorId: number;

  @Column()
  timeSlot: string;

  @Column({ default: 'booked' })
  status: string; // booked, completed, canceled
}
