from flask import Blueprint, jsonify
from db import get_connection

# Populate order status lookup list
openHireLines_bp = Blueprint("openHireLines", __name__)

@openHireLines_bp.route("/openHireLines", methods=["GET"])
def get_open_hire_Lines():
    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            """
            SELECT 
                LINES.ORDERLINETABLEID,
                ORDERS.ORDERNUM,
                LINES.ORDERLINENAME,
                CUST.CUSTNAME
            FROM 
                ORDERLINETABLE AS LINES
            JOIN
                ORDERTABLE AS ORDERS
            ON
                ORDERS.ORDERTABLEID = LINES.ORDERTABLEID
            JOIN
                CUSTTABLE AS CUST
            ON 
                CUST.CUSTTABLEID = ORDERS.CUSTTABLEID
            JOIN 
                ORDERTYPETABLE AS ORDERTYPE
            ON
                ORDERTYPE.ORDERTYPETABLEID = LINES.ORDERTYPETABLEID
            WHERE
                ORDERTYPE.DESCRIPTION  = 'Hire'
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