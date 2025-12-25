This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
Integrated with Tailwind and Typescript

## Features
- hat bot ai prototype
- auto scroll chat

## TechStacks
- React (Next js)
- react-katex
- Tailwind Css

## Setup Instruction
Dev : 
- npm install
- npm run dev
Prod :
- npm run build
- npm run start

## Assumption
In case data comes in format of object / array of object / even null, this is already handled.

## How to Wire to LLM
Adjust the mock response with an API from back end, also sending payload to them like : the question, chat list, and the input (if not null).
Validate the input in payload. Call LLM and BE should return hint and steps to accomodate the sending data.
