from flask import Flask
from flask import jsonify
from flask import request

from flask_cors import CORS

from game_logic import (
    generate_word,
    check_guess
)

from english_words import get_english_words_set

app = Flask(__name__)
CORS(app)

# ==========================
# DICTIONARY
# ==========================

web2lowerset = get_english_words_set(
    ['web2'],
    lower=True
)

# ==========================
# GAME STORAGE
# ==========================

games = {}

# ==========================
# NEW GAME
# ==========================

@app.route("/new-game", methods=["POST"])
def new_game():

    data = request.json

    difficulty = data["difficulty"]

    if difficulty == "easy":

        length = 5

    elif difficulty == "medium":

        length = 6

    else:

        length = 7

    secret_word = generate_word(length)

    game_id = str(len(games) + 1)

    games[game_id] = {

        "word": secret_word,
        "attempts": 0,
        "difficulty": difficulty
    }

    print(
        f"🌸 New Game | ID: {game_id} | Word: {secret_word}"
    )

    return jsonify({

        "game_id": game_id,
        "length": length
    })

# ==========================
# CHECK GUESS
# ==========================

@app.route("/check-guess", methods=["POST"])
def check():

    data = request.json

    game_id = data["game_id"]

    guess = data["guess"].strip().lower()

    # GAME EXISTS?

    if game_id not in games:

        return jsonify({

            "valid": False,

            "message":
            "❌ Game not found"
        })

    secret_word = games[game_id]["word"]

    # WORD LENGTH CHECK

    if len(guess) != len(secret_word):

        return jsonify({

            "valid": False,

            "message":
            "🌷 Word length mismatch"
        })

    # DICTIONARY CHECK

    if guess not in web2lowerset:

        return jsonify({

            "valid": False,

            "message":
            "📖 That's not a real word bestie"
        })

    # COUNT ATTEMPTS

    games[game_id]["attempts"] += 1

    # COLOR CHECK

    result = check_guess(
        secret_word,
        guess
    )

    won = guess.upper() == secret_word

    return jsonify({

        "valid": True,

        "result": result,

        "won": won,

        "attempts":
        games[game_id]["attempts"],

        "secret_word":
        secret_word
})

# ==========================
# TEST ROUTE
# ==========================

@app.route("/")
def home():

    return jsonify({

        "message":
        "🌸 Vocabloom Backend Running"
    })

# ==========================
# RUN APP
# ==========================

if __name__ == "__main__":

    app.run(
        debug=True,
        host="127.0.0.1",
        port=5000
    )