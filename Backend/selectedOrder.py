from flask import Blueprint, jsonify
from db import get_connection

# BuildOrder
selectedOrder_bp = Blueprint("selectedOrder", __name__)

@selectedOrder_bp.route("/selectedOrder/<orderLineId>", methods=["GET"])
def get_open_hire_Lines(orderLineId):
    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            """
            SELECT 
                ORDERS.ORDERNUM,
                ORDERS.ORDERNAME,
                LINES.ORDERLINENAME,
                LINES.ORDERLINEDATE,
                LINES.RESOURCETABLEID
            FROM 
                ORDERLINETABLE AS LINES
            JOIN
                ORDERTABLE AS ORDERS
            ON
                ORDERS.ORDERTABLEID = LINES.ORDERTABLEID
        
            WHERE
                LINES.ORDERLINETABLEID = %s
            """,
            (orderLineId,)
        )
        # Build JSON from query
        orderRecord = [
            {"orderNumber": row[0], 
             "orderName": row[1], 
             "orderLineName": row[2], 
             "orderLineDate": row[3],
             "orderLineResourceTableId": row[4],}
            for row in cursor.fetchall()
        ]
    finally:
        cursor.close()
        conn.close()
    # Return order status list to React
    return jsonify({"orderRecord": orderRecord})