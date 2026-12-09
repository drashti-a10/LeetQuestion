/**
 * @param {number[][]} isConnected
 * @return {number}
 */
var findCircleNum = function(isConnected) {
    let n = isConnected.length;

    let vis = new Array(n).fill(false);

    let count = 0;

    function dfs(i){
        vis[i] = true;
        for(let j=0; j<n; j++){
            if(isConnected[i][j] === 1 && !vis[j]){
                dfs(j);
            }
        }
    }

    for(let i=0; i<n; i++){
        if(!vis[i]){
            dfs(i);
            count++;
        }
    }

    return count;
};