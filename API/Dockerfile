# Use the official Node.js image
FROM node:22

# Create app directory
WORKDIR /usr/src/app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install app dependencies
RUN npm install --legacy-peer-deps

# Bundle app source
COPY . .

RUN npm run prisma:migrate

# Expose the port the app runs on
EXPOSE 8880

# Define the command to run the app
CMD ["npm", "start"]
