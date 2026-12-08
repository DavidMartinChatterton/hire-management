from flask import Blueprint, jsonify, request
from db import get_connection


# Get transactions related to selected hire
getHireTransactions_bp = Blueprint("getHireTransactions", __name__)

@getHireTransactions_bp.route("/getHireTransactions", methods=["GET"])


def getHireTransactions():
    conn = get_connection()
    cursor = conn.cursor()

    hire_table_id = request.args.get("hireTableId")
    
    try:
        cursor.execute(
            """
            SELECT 
                RESOURCE.RESOURCEDESCRIPTION,
                TRANS.NOTES,
                TRANS.TRANSACTIONDATE,
                TRANSTYPE.DESCRIPTION
            FROM
                ORDERLINETABLE AS LINES
            JOIN
                RESOURCETABLE AS RESOURCE
            ON
                RESOURCE.RESOURCETABLEID = LINES.RESOURCETABLEID
            JOIN 
                HIRETABLE AS HIRE
            ON
                HIRE.ORDERLINETABLEID = LINES.ORDERLINETABLEID
            JOIN
                HIRETRANSACTIONTABLE AS TRANS
            ON
                TRANS.HIRETABLEID = HIRE.HIRETABLEID
            JOIN
                HIRETRANSACTIONTYPETABLE AS TRANSTYPE
            ON
                TRANSTYPE.HIRETRANSACTIONTYPETABLEID = TRANS.HIRETRANSACTIONTYPETABLEID
            WHERE
                TRANS.HIRETABLEID = %s
            """,
            (hire_table_id,)
        )
        # Property names must match the names used in React
        hireTransactions = [
            {"resource": row[0], 
             "notes": row[1], 
             "transDate": row[2].strftime("%d/%m/%Y"), 
             "transType": row[3]} 
            for row in cursor.fetchall()
        ]
    finally:
        cursor.close()
        conn.close()
    # Return hire trans list to React
    return jsonify({"hireTransactions": hireTransactions})