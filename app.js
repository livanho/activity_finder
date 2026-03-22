document.getElementById("findBtn").addEventListener("click", getActivity);

function getActivity() {
  const participants = document.getElementById("participants").value;
  const type = document.getElementById("type").value;

  let url = "https://www.boredapi.com/api/activity";

  const params = [];
  if (participants) params.push(`participants=${participants}`);
  if (type) params.push(`type=${type}`);

  if (params.length > 0) {
    url += "?" + params.join("&");
  }

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        document.getElementById("result").innerText = "No activity found. Try different filters.";
      } else {
        document.getElementById("result").innerText = data.activity;
      }
    })
    .catch(() => {
      document.getElementById("result").innerText = "Error fetching activity. Check your connection.";
    });
}