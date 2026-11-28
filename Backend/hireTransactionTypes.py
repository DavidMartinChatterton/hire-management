from flask import Blueprint, jsonify
from db import get_connection

# Populate hire transaction types lookup list
hireTransactionTypes_bp = Blueprint("hireTransactionTypes", __name__)

@hireTransactionTypes_bp.route("/hireTransactionTypes", methods=["GET"])
def gethireTransactionTypes():
    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            """
            SELECT 
                TRANSTYPES.HIRETRANSACTIONTYPETABLEID,
                TRANSTYPES.DESCRIPTION 
            FROM 
                HIRETRANSACTIONTYPETABLE AS TRANSTYPES
           
            """
        )
        # Property names must match the names used in React
        hireTransactionTypes = [
            {"transactionTypeTableId": row[0], 
             "description": row[1] } 
            for row in cursor.fetchall()
        ]
    finally:
        cursor.close()
        conn.close()
    # Return transaction types list to React
    return jsonify({"hireTransactionTypes": hireTransactionTypes})