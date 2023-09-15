main();

function main() {

    const canvas = document.getElementById("mainCanvas");
    const gl = canvas.getContext('webgl');

    if (gl === null) {
        alert(
          "you got no webgl tf brower are u using!?!?",
        );
        return;
    }

}