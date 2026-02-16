#include<iostream>
#include<vector>
using namespace std;
int main() {
    int N;
    cin >> N;

    int M;
    cin >> M;

    int K;
    cin >> K;

    // days[i] = 1 if obligation on day i, else 0
    vector<int> days(N + 1, 0);

    for (int i = 0; i < M; i++) {
        int d;
        cin >> d;
        if (d >= 1 && d <= N)
            days[d] = 1;
    }

    int left = 1;
    int obligationCount = 0;
    int maxVacation = 0;

    for (int right = 1; right <= N; right++) {
        if (days[right] == 1)
            obligationCount++;

        // shrink window if obligations exceed K
        while (obligationCount > K) {
            if (days[left] == 1)
                obligationCount--;
            left++;
        }

        // update maximum length
        maxVacation = max(maxVacation, right - left + 1);
    }

    cout << maxVacation << "\n";
    return 0;
}

