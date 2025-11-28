import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { User } from '../models/user.model.ts';
import { comparePassword } from '../utils/password.util.ts';

export default passport.use(
  'local',
  new LocalStrategy(async (username, password, done) => {
    try {
      console.log('Check local user', username, password);
      const findUser = await User.findOne({ username });

      if (!findUser) throw new Error('User not found');
      if (!comparePassword(password, findUser.password))
        throw new Error('Bad Credentials');

      done(null, findUser);
    } catch (error) {
      done(error);
    }
  }),
);
