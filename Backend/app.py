from flask import Flask
from flask_cors import CORS
from openHireLines import openHireLines_bp
from customerDetails import customerDetails_bp #delete this later
from selectedCustomer import selectedCustomer_bp
from selectedResource import selectedResource_bp
from selectedOrder import selectedOrder_bp
from selectedHireStatus import selectedHireStatus_bp
from saveHireRecord import saveHireRecord_bp
from openHireRecords import openHireRecords_bp
from hireTransactionTypes import hireTransactionTypes_bp
from saveHireTransactionRecord import saveHireTransactionRecord_bp
from getHireTransactions import getHireTransactions_bp

                            

app = Flask(__name__)
CORS(app)
app.register_blueprint(openHireLines_bp);
app.register_blueprint(customerDetails_bp); 
app.register_blueprint(selectedCustomer_bp);
app.register_blueprint(selectedResource_bp);
app.register_blueprint(selectedOrder_bp);
app.register_blueprint(selectedHireStatus_bp);
app.register_blueprint(saveHireRecord_bp);
app.register_blueprint(openHireRecords_bp);
app.register_blueprint(hireTransactionTypes_bp);
app.register_blueprint(saveHireTransactionRecord_bp);
app.register_blueprint(getHireTransactions_bp);
                       
@app.route("/")
def home():
    return "Hire Management API Running"

if __name__ == "__main__":
    app.run(debug=True)