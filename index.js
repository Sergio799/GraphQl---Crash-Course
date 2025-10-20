// import { ApolloServer } from '@apollo/server';
// import { startStandaloneServer } from '@apollo/server/standalone';
// import { typeDefs } from './schema.js';
// import db from './_db.js';

// // ✅ Define resolvers first
// const resolvers = {
//     Query: {
//         games() {
//             return db.games;
//         },
//         game(_, args) {
//             return db.games.find((game) => review.id === args.id);
//         },
//         reviews() {
//             return db.reviews;
//         },
//         review(_, args) {
//             return db.reviews.find((review) => review.id === args.id);
//         },
//         authors() {
//             return db.authors;
//         },
//         author(_, args) {
//             return db.authors.find((author) => review.id === args.id);
//         }
//     },
// };

// // ✅ Create Apollo server with typeDefs + resolvers
// const server = new ApolloServer({
//     typeDefs,
//     resolvers,
// });

// // ✅ Start server
// const { url } = await startStandaloneServer(server, {
//     listen: { port: 4000 },
// });

// console.log(`🚀 Server ready at: ${url}`);



import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema.js';
import db from './_db.js';

// ✅ Define resolvers first
const resolvers = {
    Query: {
        games() {
            return db.games;
        },
        game(_, args) {
            return db.games.find((game) => game.id === args.id);
        },
        reviews() {
            return db.reviews;
        },
        review(_, args) {
            return db.reviews.find((review) => review.id === args.id);
        },
        authors() {
            return db.authors;
        },
        author(_, args) {
            return db.authors.find((author) => author.id === args.id);
        }
    },
    Game: {
        reviews(parent) {
            return db.reviews.filter((review) => review.gameId === parent.id);
        }

    },
    Author: {
        reviews(parent) {
            return db.reviews.filter((review) => review.authorId === parent.id);
        }
    }
}
// ✅ Create Apollo server with typeDefs + resolvers
const server = new ApolloServer({
    typeDefs,
    resolvers,
});

// ✅ Start server
const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
});

console.log(`🚀 Server ready at: ${url}`);