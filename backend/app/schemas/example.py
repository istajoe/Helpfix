def get_even_number(numbers):
    for n in numbers:
        if n % 2 == 0:
            return n


numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
get_even_number(numbers)
