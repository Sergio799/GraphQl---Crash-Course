export const typeDefs = `#graphql
    type Game {
        id: ID!
        title: String!
        platform: [String!]!
        year: Int!
        reviews: [Review!]!
    }

    type Review {
        id: ID!
        gameId: ID!
        content: String!
        games: Game!
        author: Author!
    }

    type Author {
        id: ID!
        firstName: String!
        lastName: String!
        reviews: [Review!]!
    }

    type Query {
        reviews: [Review]
        review(id: ID!): Review
        games: [Game]
        game(id: ID!): Game
        authors: [Author]
        author(id: ID!): Author
    }
`
