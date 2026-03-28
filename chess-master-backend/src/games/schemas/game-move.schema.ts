import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import type { GameMove as GameMoveShape } from '../interfaces/game.interface';

@Schema({ _id: false })
export class GameMove implements GameMoveShape {
  @Prop({ trim: true })
  fenAfter?: string;

  @Prop({ default: () => new Date(), type: Date })
  playedAt: Date;

  @Prop({ trim: true })
  san?: string;

  @Prop({ required: true, trim: true })
  uci: string;
}

export const GameMoveSchema = SchemaFactory.createForClass(GameMove);
