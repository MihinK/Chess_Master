import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

import type { Academy as AcademyShape } from '../interfaces/academy.interface';

export type AcademyDocument = HydratedDocument<Academy>;

@Schema({ collection: 'academies', timestamps: true })
export class Academy implements AcademyShape {
  @Prop({ trim: true })
  description?: string;

  @Prop({ required: true, trim: true })
  name: string;
}

export const AcademySchema = SchemaFactory.createForClass(Academy);

AcademySchema.index({ name: 1 }, { unique: true });
