import passport from 'passport';
import { User } from '../models/user.model.ts';
import { DiscordUser } from '../models/discord-user.model.ts';

// Define authentication providers
export enum AuthProvider {
  LOCAL = 'local',
  DISCORD = 'discord',
  // Add more providers here as needed
  // GOOGLE = 'google',
  // GITHUB = 'github',
}

interface SerializedUser {
  id: string;
  provider: AuthProvider;
}

export const setupPassport = (): void => {
  passport.serializeUser((user, done) => {
    console.log('Serialize user', user);

    // Determine provider based on user properties
    let provider: AuthProvider = AuthProvider.LOCAL;
    if (user.discordId) {
      provider = AuthProvider.DISCORD;
    }
    // Add more provider checks here
    // else if (user.googleId) provider = AuthProvider.GOOGLE;

    const serializedData: SerializedUser = {
      id: (user._id || user.id) as string,
      provider,
    };

    done(null, serializedData);
  });

  passport.deserializeUser(async (serializedData: SerializedUser, done) => {
    try {
      console.log('Deserialize user', serializedData);

      let findUser;

      switch (serializedData.provider) {
        case AuthProvider.DISCORD:
          findUser = await DiscordUser.findById(serializedData.id);
          console.log('Deserialize discord user', findUser);
          break;

        case AuthProvider.LOCAL:
          findUser = await User.findById(serializedData.id);
          console.log('Deserialize local user', findUser);
          break;

        // Add more providers here
        // case AuthProvider.GOOGLE:
        //   findUser = await GoogleUser.findById(serializedData.id);
        //   break;

        default:
          console.error('Unknown provider:', serializedData.provider);
          return done(null, false);
      }

      return findUser ? done(null, findUser) : done(null, false);
    } catch (error) {
      console.error('Deserialization error:', error);
      return done(error, null);
    }
  });
};
