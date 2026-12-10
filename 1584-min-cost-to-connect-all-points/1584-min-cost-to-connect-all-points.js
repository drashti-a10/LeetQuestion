/**
 * @param {number[][]} points
 * @return {number}
 */
var minCostConnectPoints = function(points) {
    let n = points.length;

    let visited = new Array(n).fill(false);

   let minHeap = new MinPriorityQueue(a => a[0]);
    minHeap.enqueue([0,0]);

    let totalCost = 0;
    let edgesUsed = 0;

    while(!minHeap.isEmpty() && edgesUsed < n){
        let[cost, node] = minHeap.dequeue();

        if(visited[node]) continue;

        visited[node] = true;
        totalCost += cost;
        edgesUsed++;


        for(let next =0; next<n; next++){
            if(!visited[next]){
                let distance = Math.abs(points[node][0] - points[next][0])+Math.abs(points[node][1]- points[next][1]);
                minHeap.enqueue([distance,next]);
            }
        }
    }
    return totalCost;
};