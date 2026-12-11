import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('routes')
export class RouteEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  distance: number;

  @Column()
  duration: string;

  @Column('float')
  rating: number;

  @Column()
  category: string;

  @Column()
  startLocation: string;
}