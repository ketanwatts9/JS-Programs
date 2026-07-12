let timer = setTimeout(() => {
    console.log("this will not run");
}, 5000);
clearTimeout(timer);