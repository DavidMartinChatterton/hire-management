from flask import Blueprint, jsonify
from db import get_connection

# Get transactions related to selected hire
getHireTransactions_bp = Blueprint("getHireTransactions", __name__)

@getHireTransactions_bp.route("/getHireTransactions", methods=["GET"])
def get_open_hire_Lines():
    conn = get_connection()
    cursor = conn.cursor()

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
            """
        )
        # Property names must match the names used in React
        hire_order_list = [
            {"orderLineTableId": row[0], 
             "orderNumber": row[1], 
             "orderLineName": row[2], 
             "custName": row[3]} 
            for row in cursor.fetchall()
        ]
    finally:
        cursor.close()
        conn.close()
    # Return order status list to React
    return jsonify({"hireOrderList": hire_order_list})