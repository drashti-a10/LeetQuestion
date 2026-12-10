/**
 * @param {number} n
 * @param {number[][]} flights
 * @param {number} src
 * @param {number} dst
 * @param {number} k
 * @return {number}
 */
var findCheapestPrice = function(n, flights, src, dst, k) {
    let adj = Array.from({length: n}, () => []);

    for(let[u,v,wt] of flights){
        adj[u].push([v,wt]);
    }

    let dis = new Array(n).fill(Infinity);
    dis[src] = 0;

    let queue = [[src,0,-1]];
    let front = 0;

    while(front < queue.length){
        let[u, cost, stops] = queue[front++];

        for(let[v,wt] of adj[u]){
            let newCost = cost + wt;
            if(newCost < dis[v] && stops+1 <= k){
                dis[v] = newCost;
                queue.push([v, newCost, stops+1]);
            }
        }
    }
    return dis[dst] === Infinity?-1: dis[dst];
};