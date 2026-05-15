#include <iostream>
using namespace std;

int getMax(int num[], int n){
    int Max = INT16_MIN;

    for(int i=0 ; i<n; i++){
        if(num[i] > Max){
            Max = num[i];
        }
    }

    return Max;
}


int main(){

    int size;
    cin >> size;

    int num[100];

    for(int i=0; i<size; i++){
        cin >> num[i];

    
    }

    cout<< "max value is "<< getMax(num, size) << endl;


}