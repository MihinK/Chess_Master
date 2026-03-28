import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

import { Academy } from '../../academies/schemas/academy.schema';
import { User } from '../../users/schemas/user.schema';
import type { GameResult, GameStatus } from '../interfaces/game.interface';
import { GameMove, GameMoveSchema } from './game-move.schema';

export type GameDocument = HydratedDocument<Game>;

@Schema({ collection: 'games', timestamps: true })
export class Game {
  @Prop({ ref: Academy.name, type: Types.ObjectId })
  academyId?: Types.ObjectId;

  @Prop({ ref: User.name, required: true, type: Types.ObjectId })
  blackPlayerId: Types.ObjectId;

  @Prop({ required: true, trim: true })
  fen: string;

  @Prop({ default: [], type: [GameMoveSchema] })
  moves: GameMove[];

  @Prop({ default: '', trim: true })
  pgn: string;

  @Prop({ enum: ['*', '0-1', '1-0', '1/2-1/2'], type: String })
  result?: GameResult;

  @Prop({
    default: 'active',
    enum: ['aborted', 'active', 'completed'],
    type: String,
  })
  status: GameStatus;

  @Prop({ ref: User.name, required: true, type: Types.ObjectId })
  whitePlayerId: Types.ObjectId;
}

export const GameSchema = SchemaFactory.createForClass(Game);

GameSchema.index({ academyId: 1, updatedAt: -1 });
GameSchema.index({ blackPlayerId: 1, status: 1 });
GameSchema.index({ whitePlayerId: 1, status: 1 });
