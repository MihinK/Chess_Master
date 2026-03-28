import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

import type { UserRole } from '../interfaces/user.interface';
import { Academy } from '../../academies/schemas/academy.schema';
import { StudentProfile, StudentProfileSchema } from './student-profile.schema';

export type UserDocument = HydratedDocument<User>;

@Schema({ collection: 'users', timestamps: true })
export class User {
  @Prop({ ref: Academy.name, type: Types.ObjectId })
  academyId?: Types.ObjectId;

  @Prop({ lowercase: true, required: true, trim: true })
  email: string;

  @Prop({ required: true, trim: true })
  firstName: string;

  @Prop({ sparse: true, trim: true, unique: true })
  googleId?: string;

  @Prop({ required: true, trim: true })
  lastName: string;

  @Prop()
  passwordHash?: string;

  @Prop({
    enum: ['coach', 'student', 'super_admin'],
    required: true,
    type: String,
  })
  role: UserRole;

  @Prop({ type: StudentProfileSchema })
  studentProfile?: StudentProfile;
}

export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.index({ email: 1 }, { unique: true });
UserSchema.index({ academyId: 1, role: 1 });
