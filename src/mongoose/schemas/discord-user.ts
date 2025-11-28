import mongoose, { Schema } from 'mongoose';
import type { UserDiscord } from '../../types/user.ts';

const DiscordUserSchema = new Schema<UserDiscord>({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  discordId: {
    type: String,
    required: true,
    unique: true,
  },
});

export const DiscordUser = mongoose.model<UserDiscord>(
  'DiscordUser',
  DiscordUserSchema,
);
