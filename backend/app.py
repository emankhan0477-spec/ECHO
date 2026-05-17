from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import json

app = Flask(__name__)

CORS(
    app,
    resources={r"/*": {"origins": "*"}}
)

OLLAMA_URL = "http://localhost:11434/api/generate"

# Load memory
def load_memory():
    with open("memory.json", "r") as file:
        return json.load(file)

# Save memory
def save_memory(data):
    with open("memory.json", "w") as file:
        json.dump(data, file, indent=4)

@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()

    user_message = data.get("message")

    memory = load_memory()

    personality = memory["personality"]

    past_memories = "\n".join(
        memory["memories"][-5:]
    )

    # Personality prompts
    personality_prompts = {
        "NOVA":
        "You are calm, emotionally intelligent, warm, supportive, and empathetic.",

        "AXIS":
        "You are strategic, logical, focused, and productivity-oriented.",

        "LUNA":
        "You are playful, expressive, creative, energetic, and artistic."
    }

    system_prompt = personality_prompts.get(
        personality
    )

    full_prompt = f"""
    You are ECHO.

    {system_prompt}

    Previous memories:
    {past_memories}

    User:
    {user_message}
    """

    payload = {
        "model": "mistral",
        "prompt": full_prompt,
        "stream": False
    }

    try:
        response = requests.post(
            OLLAMA_URL,
            json=payload,
            timeout=120
        )

        result = response.json()

        ai_response = result["response"]

        # Save new memory
        memory["memories"].append(
            f"User: {user_message}"
        )

        memory["memories"].append(
            f"ECHO: {ai_response}"
        )

        save_memory(memory)

        return jsonify({
            "reply": ai_response
        })

    except Exception as e:
        print("ERROR:", e)

        return jsonify({
            "reply": "Memory connection failed."
        })

if __name__ == "__main__":
    app.run(debug=False)