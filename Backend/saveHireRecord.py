from db import get_connection
from flask import Blueprint, request, jsonify

saveHireRecord_bp = Blueprint("saveHireRecord", __name__)


@saveHireRecord_bp.route("/saveHireRecord", methods=["POST"])
def save_hire_record():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "Expected a JSON object."
        }), 400

    print("Received:", data)

    hireline_tableid = data.get("selectedOrderLine")
    hire_status = data.get("selectedStatus")
    hire_text = data.get("hireText")
    hire_date = data.get("hireDate")
    planned_return_date = data.get("plannedReturnDate")
    #return_date = data.get("returnedDate")

    print("Order Line:", hireline_tableid)
    print("Status:", hire_status)
    print("Text:", hire_text)

    conn = get_connection()
    cursor = conn.cursor()
   
    try:
        
        cursor.execute(
            """
            INSERT INTO HIRETABLE
            (
                ORDERLINETABLEID,
                HIRESTATUSTABLEID,
                HIRETEXT,
                HIREDATE,
                PLANNEDRETURNDATE
                
            )
            VALUES (%s, %s, %s, %s, %s)
            RETURNING HIRETABLEID;
            """,
            (
                hireline_tableid,
                hire_status,
                hire_text.strip() if hire_text else "",
                hire_date,
                planned_return_date
            )
        )

        new_hire_id = cursor.fetchone()[0]

        conn.commit()

        return jsonify({
            "message": "New hire created successfully",
            "HireTableId": new_hire_id
        }), 201

    except Exception as e:

        conn.rollback()

        print("INSERT FAILED:", str(e))

        return jsonify({
            "error": str(e)
        }), 500

    finally:

        cursor.close()
        conn.close()