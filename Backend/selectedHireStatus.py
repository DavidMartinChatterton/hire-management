from flask import Blueprint, jsonify
from db import get_connection

# BuildResource
selectedHireStatus_bp = Blueprint("selectedHireStatus", __name__)

@selectedHireStatus_bp.route("/selectedHireStatus", methods=["GET"])

def get_hire_statuses():
    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
        """
        SELECT 
            HIRESTATUS.HIRESTATUSTABLEID,
            HIRESTATUS.DESCRIPTION
 	    FROM 
		    HIRESTATUSTABLE AS HIRESTATUS
        ORDER BY
            HIRESTATUS.DESCRIPTION
	
        """,   
        )
        # Build JSON from query
        hireStatusRecord = [
            {"hireStatusTableId": row[0], 
             "description": row[1],} 
            for row in cursor.fetchall()
        ]
    finally:
        cursor.close()
        conn.close()
    # Return order status list to React
    return jsonify({"hireStatusRecord": hireStatusRecord})