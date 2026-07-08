from wonderwords import RandomWord

rw = RandomWord()


def generate_word(length):

    while True:

        word = rw.word(
            word_min_length=length,
            word_max_length=length
        )

        if word and word.isalpha():

            return word.upper()


def check_guess(secret_word, guess):

    result = []

    secret_word = secret_word.upper()
    guess = guess.upper()

    for i in range(len(secret_word)):

        if guess[i] == secret_word[i]:

            result.append("green")

        elif guess[i] in secret_word:

            result.append("yellow")

        else:

            result.append("gray")

    return result