import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import type { StudentProfile as StudentProfileShape } from '../interfaces/user.interface';

@Schema({ _id: false })
export class StudentProfile implements StudentProfileShape {
  @Prop({ default: 1200, max: 4000, min: 0 })
  elo: number;

  @Prop({ default: 'current', enum: ['current', 'overdue'] })
  paymentStatus: 'current' | 'overdue';
}

export const StudentProfileSchema =
  SchemaFactory.createForClass(StudentProfile);
