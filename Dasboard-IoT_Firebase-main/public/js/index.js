// js/index.js

auth.onAuthStateChanged(function(user) {
  if (user) {
    var uid = user.uid;
    
    // Database paths - HANYA TEMPERATURE & HUMIDITY
    var tempPath = 'UsersData/' + uid + '/temperature';
    var humPath = 'UsersData/' + uid + '/humidity';
    
    // Database references
    var tempRef = db.ref(tempPath);
    var humRef = db.ref(humPath);
    
    // Listen to temperature changes
    tempRef.on('value', function(snapshot) {
      var tempValue = snapshot.val();
      if (tempValue !== null) {
        document.getElementById("temp").innerHTML = tempValue.toFixed(2);
      } else {
        document.getElementById("temp").innerHTML = "No data";
      }
    });
    
    // Listen to humidity changes
    humRef.on('value', function(snapshot) {
      var humValue = snapshot.val();
      if (humValue !== null) {
        document.getElementById("hum").innerHTML = humValue.toFixed(2);
      } else {
        document.getElementById("hum").innerHTML = "No data";
      }
    });
  }
});
