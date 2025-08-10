import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class QueueItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  queueNumber: number;

  @Column()
  patientName: string;

  @Column({ default: 'waiting' })
  status: string; // waiting, with-doctor, completed, skipped

  @Column({ nullable: true })
  note: string;
}
