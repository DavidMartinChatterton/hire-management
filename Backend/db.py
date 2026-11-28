import psycopg

def get_connection():
    return psycopg.connect(
        host="localhost",
        dbname="planthire",
        user="postgres",
        password="Cloth@Plate@5pray",
        port=5432,
    )