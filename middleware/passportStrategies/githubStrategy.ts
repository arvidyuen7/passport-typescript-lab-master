import { Strategy as GitHubStrategy } from 'passport-github2';
import { PassportStrategy } from '../../interfaces/index';
import { database } from '../../models/userModel';

const githubStrategy: GitHubStrategy = new GitHubStrategy(
    {
        clientID: "Ov23lilEThIIGtqPHdVM",
        clientSecret: "a523a2f8d31577ea450222ccc0f4a6d85835d672",
        callbackURL: "http://localhost:8000/auth/github/callback",
        passReqToCallback: true,
    },
    
    /* FIX ME 😭 */
    async (
        req: any, 
        accessToken: any, 
        refreshToken: any, 
        profile: any, 
        done: any
    ) => {
        // Find or create user from Github user
        let user = null;
        user = database.find(user => user.id == profile.id)
        if (!user) {
            user = { id: profile.id, name: profile.displayName };
            database.push(user);
        }
        done(null, user)
    },
);

const passportGitHubStrategy: PassportStrategy = {
    name: 'github',
    strategy: githubStrategy,
};

export default passportGitHubStrategy;
