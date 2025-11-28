import passport from 'passport';
import { Strategy as DiscordStrategy } from 'passport-discord';
import { DiscordUser } from '../models/discord-user.model.ts';

const DISCORD_CLIENT_ID =
  process.env.DISCORD_CLIENT_ID || '1440631694213386312';
const DISCORD_CLIENT_SECRET =
  process.env.DISCORD_CLIENT_SECRET || 'lvI-7vtd2nSF9LCW7X-ijluHlmYCvEdS';
const DISCORD_CALLBACK_URL =
  process.env.DISCORD_CALLBACK_URL ||
  'http://localhost:3000/api/auth/discord/redirect';

export default passport.use(
  'discord',
  new DiscordStrategy(
    {
      clientID: DISCORD_CLIENT_ID,
      clientSecret: DISCORD_CLIENT_SECRET,
      callbackURL: DISCORD_CALLBACK_URL,
      scope: ['identify', 'guilds', 'email'],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let findUser = await DiscordUser.findOne({ discordId: profile.id });

        if (!findUser) {
          console.log('Creating new Discord user', profile.username);
          const newUser = new DiscordUser({
            username: profile.username,
            discordId: profile.id,
          });
          findUser = await newUser.save();
        }

        return done(null, findUser as Express.User);
      } catch (error) {
        console.error('Discord strategy error:', error);
        return done(error);
      }
    },
  ),
);
