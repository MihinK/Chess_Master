import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { AcademiesModule } from './academies/academies.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GamesModule } from './games/games.module';
import { UsersModule } from './users/users.module';

@Module({
  controllers: [AppController],
  imports: [
    AcademiesModule,
    ConfigModule.forRoot({ isGlobal: true }),
    GamesModule,
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri:
          config.get<string>('MONGODB_URI') ??
          'mongodb://root:rootpassword@localhost:27017/chess_master?authSource=admin',
      }),
    }),
    UsersModule,
  ],
  providers: [AppService],
})
export class AppModule {}
