/**
 * @param {number[][]} image
 * @param {number} sr
 * @param {number} sc
 * @param {number} color
 * @return {number[][]}
 */
var floodFill = function(image, sr, sc, color) {
    let n = image.length;
    let m = image[0].length;
    let originalcolor = image[sr][sc];
    if(originalcolor === color){
        return image;
    }

    function dfs(i,j){
        if(i<0|| j<0|| i>=n|| j>=m|| image[i][j] != originalcolor ){
            return;
        }

        image[i][j] = color;
        dfs(i-1,j);
        dfs(i+1,j);
        dfs(i,j-1);
        dfs(i,j+1);
    }

    dfs(sr,sc);
    return image;
};