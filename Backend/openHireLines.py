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
                RESOURCE.RESOURCEDESCRIPTION,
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
                RESOURCETABLE AS RESOURCE
            ON
                RESOURCE.RESOURCETABLEID = LINES.RESOURCETABLEID
            """
        )
        # Property names must match the names used in React
        hire_order_list = [
            {"orderLineTableId": row[0], 
             "ResourceDescription": row[1],
             "custName": row[2]} 
            for row in cursor.fetchall()
        ]
    finally:
        cursor.close()
        conn.close()
    # Return order status list to React
    return jsonify({"hireOrderList": hire_order_list})