import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { Academy, AcademySchema } from './schemas/academy.schema';

@Module({
  exports: [MongooseModule],
  imports: [
    MongooseModule.forFeature([{ name: Academy.name, schema: AcademySchema }]),
  ],
})
export class AcademiesModule {}
