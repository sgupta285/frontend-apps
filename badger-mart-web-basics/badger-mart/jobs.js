function submitApplication(e) {
    e.preventDefault(); // prevents the default form submission behavior

    const jobOptions = document.getElementsByName('job'); 
    let selectedJob = null;

    
    for (let i = 0; i < jobOptions.length; i++) {
        if (jobOptions[i].checked) {
            selectedJob = jobOptions[i].value;
            break; // stop once a selected job is found
        }
    }

    // alert the user based on their selection
    if (selectedJob) {
        alert("Thank you for applying to be a " + selectedJob + "!");
    } else {
        alert("Please select a job!");
    }
}
