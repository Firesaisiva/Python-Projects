public class Demo {
    public static void main(String[] args) {
        // Example from the visualization
        int[] persons = {0, 1, 1, 0, 0, 1, 0};
        int[] times = {0, 5, 10, 15, 20, 25, 30};
        
        TopVotedCandidate tvc = new TopVotedCandidate(persons, times);
        
        System.out.println("=== TopVotedCandidate Demo ===");
        System.out.println("Votes: [0, 1, 1, 0, 0, 1, 0]");
        System.out.println("Times: [0, 5, 10, 15, 20, 25, 30]");
        System.out.println();
        
        // Test various query times
        int[] queryTimes = {3, 12, 25, 15, 24, 8};
        
        for (int queryTime : queryTimes) {
            int leader = tvc.q(queryTime);
            System.out.printf("Leader at time %d: Person %d\n", queryTime, leader);
        }
        
        System.out.println();
        System.out.println("Explanation:");
        System.out.println("- At time 3: Person 0 leads (only vote so far)");
        System.out.println("- At time 12: Person 1 leads (2 votes vs 1)");
        System.out.println("- At time 25: Person 1 leads (3 votes vs 3, but more recent)");
        System.out.println("- At time 15: Person 0 leads (2 votes vs 2, but more recent)");
        System.out.println("- At time 24: Person 0 leads (3 votes vs 2)");
        System.out.println("- At time 8: Person 1 leads (2 votes vs 1)");
    }
}

class TopVotedCandidate {
    int [] times;
    int [] leads;
    public TopVotedCandidate(int[] persons, int[] times) {
        int n = persons.length;
        this.times = times;
        leads = new int[n];

        int[] votes = new int[n];

        int maxVotes = 0,leader = -1;
        for(int i = 0;i < n; i++){
            int p = persons[i];
            int t = times[i];

            votes[p]++;
            if(votes[p] >= maxVotes){
                maxVotes = votes[p];
                leader = p;
            }
            leads[i] = leader;
        }
    }
    
    public int q(int t) {
        int lo = 0,hi = times.length-1;
        while(lo < hi){
            int mid = (lo + hi+1) / 2;
            if(times[mid] <= t){
                lo = mid;

            }else{
                hi = mid-1;
            }
        }
        return leads[lo];
    }
}