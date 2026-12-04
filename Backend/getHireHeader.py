from flask import Blueprint, jsonify, request
from db import get_connection

getHireHeader_bp = Blueprint("getHireHeader", __name__)

@getHireHeader_bp.route("/getHireHeader", methods=["GET"])
def getHireHeader():

    # Receive hireTableId from React
    hire_table_id = request.args.get("hireTableId")

    conn = get_connection()
    cursor = conn.cursor()

    try:

        cursor.execute(
            """
            SELECT
                HIRE.HIRETEXT,
                HIRE.HIREDATE,
                HIRE.PLANNEDRETURNDATE,
                STATUS.DESCRIPTION AS hireStatus
            FROM
                HIRETABLE AS HIRE
            JOIN
                HIRESTATUSTABLE AS STATUS
            ON
                STATUS.HIRESTATUSTABLEID = HIRE.HIRESTATUSTABLEID
            WHERE
                HIRETABLEID = %s
            """,
            (hire_table_id,)
        )

        row = cursor.fetchone()

        # No Hire Header found
        if row is None:
            return jsonify({
                "hireExists": False
            })

        # Hire Header found
        return jsonify({
            "hireExists": True,
            "hireText": row[0],
            "hireDate": row[1],
            "plannedReturnDate": row[2],
            "hireStatus": row[3]
        })

    finally:
        cursor.close()
        conn.close()