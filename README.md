# Transform API

A simple Node.js Express API that transforms sentences by counting words, finding unique words, and reversing the sentence order.

## Installation

1. Clone or download the project files
2. Run `npm install` to install dependencies
3. Run `npm start` to start the server

## API Endpoint

### POST /api/transform

**Input:**
```json
{
  "sentence": "I love working with JavaScript and Node.js"
}
Output:
{
  "word_count": 7,
  "unique_words": ["i", "love", "working", "with", "javascript", "and", "node.js"],
  "reversed_sentence": "Node.js and JavaScript with working love I"
}