# QuizBuzz deployment update
FROM node:22-alpine

WORKDIR /app

COPY quizzy-bangla-premium.zip /tmp/app.zip

RUN apk add --no-cache unzip \
    && unzip /tmp/app.zip -d /tmp/src \
    && cp -a /tmp/src/quizzy-bangla-premium/. /app/ \
    && rm -rf /tmp/src /tmp/app.zip \
    && npm install --omit=dev

ENV NODE_ENV=production

EXPOSE 3000

CMD ["npm", "start"]

