import passport from 'passport';
import { Strategy as DiscordStrategy } from 'passport-discord';
import { DiscordUser } from '../mongoose/schemas/discord-user.ts';
import type { Document, Types } from 'mongoose';
import type { UserDiscord } from '../types/user.ts';

export default passport.use(
  'discord',
  new DiscordStrategy(
    {
      clientID: '1440631694213386312',
      clientSecret: 'lvI-7vtd2nSF9LCW7X-ijluHlmYCvEdS',
      callbackURL: 'http://localhost:3000/api/auth/discord/redirect',
      scope: ['identify', 'guilds', 'email'],
    },
    async (accessToken, refreshToken, profile, done) => {
      let findUser;

      console.log('Check discord user', profile);
      try {
        findUser = await DiscordUser.findOne({ discordId: profile.id });
      } catch (error) {
        return done(error);
      }

      if (!findUser) {
        const newUser = new DiscordUser({
          username: profile.username,
          discordId: profile.id,
        });

        try {
          findUser = await newUser.save();
        } catch (error) {
          console.log(error);
          return done(error);
        }
      }

      return done(null, findUser as Express.User);
    },
  ),
);
