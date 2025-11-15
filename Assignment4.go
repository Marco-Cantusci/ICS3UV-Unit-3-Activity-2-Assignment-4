/*
 * @author Marco Cantusci
 * @verion 1.0.0
 * @date 2025-11-15
 * @fileoverview Interest rate calculator
 */

package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

func main() {

	// declare variables
	var initialValueString string
	var initialValueFloat float64
	var interestRateString string
	var interestRateFloat float64

	reader := bufio.NewReader(os.Stdin)

	// input
	fmt.Print("Enter the intitial amount of money: \n")
	initialValueString, _ = reader.ReadString('\n')
	initialValueString = strings.TrimSpace(initialValueString)
	initialValueFloat, _ = strconv.ParseFloat(initialValueString, 64)

	fmt.Print("Enter the interest rate(%): \n")
	interestRateString, _ = reader.ReadString('\n')
	interestRateString = strings.TrimSpace(interestRateString)
	interestRateFloat, _ = strconv.ParseFloat(interestRateString, 64)

	// make interest rate into decimal
	var interestRateFloatDecimal float64 = interestRateFloat / 100

	// heading
	fmt.Printf("%-10s%10s%15s%15s\n", "Year", "Initial", "Interest", "Current")

	// year 1
	var interestGained1 float64 = initialValueFloat * interestRateFloatDecimal
	var balance1 float64 = initialValueFloat + interestGained1
	fmt.Printf("%-10s%10.2f%15.2f%15.2f\n", "1", initialValueFloat, interestGained1, balance1)

	// year 2
	var interestGained2 float64 = balance1 * interestRateFloatDecimal
	var balance2 float64 = balance1 + interestGained2
	fmt.Printf("%-10s%10.2f%15.2f%15.2f\n", "2", initialValueFloat, interestGained2, balance2)

	// year 3
	var interestGained3 float64 = balance2 * interestRateFloatDecimal
	var balance3 float64 = balance2 + interestGained3
	fmt.Printf("%-10s%10.2f%15.2f%15.2f\n", "3", initialValueFloat, interestGained3, balance3)

	// year 4
	var interestGained4 float64 = balance3 * interestRateFloatDecimal
	var balance4 float64 = balance3 + interestGained4
	fmt.Printf("%-10s%10.2f%15.2f%15.2f\n", "4", initialValueFloat, interestGained4, balance4)

	// year 5
	var interestGained5 float64 = balance4 * interestRateFloatDecimal
	var balance5 float64 = balance4 + interestGained5
	fmt.Printf("%-10s%10.2f%15.2f%15.2f\n", "5", initialValueFloat, interestGained5, balance5)

	// year 6
	var interestGained6 float64 = balance5 * interestRateFloatDecimal
	var balance6 float64 = balance5 + interestGained6
	fmt.Printf("%-10s%10.2f%15.2f%15.2f\n", "6", initialValueFloat, interestGained6, balance6)

	// year 7
	var interestGained7 float64 = balance6 * interestRateFloatDecimal
	var balance7 float64 = balance6 + interestGained7
	fmt.Printf("%-10s%10.2f%15.2f%15.2f\n", "7", initialValueFloat, interestGained7, balance7)

	// year 8
	var interestGained8 float64 = balance7 * interestRateFloatDecimal
	var balance8 float64 = balance7 + interestGained8
	fmt.Printf("%-10s%10.2f%15.2f%15.2f\n", "8", initialValueFloat, interestGained8, balance8)

	// year 9
	var interestGained9 float64 = balance8 * interestRateFloatDecimal
	var balance9 float64 = balance8 + interestGained9
	fmt.Printf("%-10s%10.2f%15.2f%15.2f\n", "9", initialValueFloat, interestGained9, balance9)

	// year 10
	var interestGained10 float64 = balance9 * interestRateFloatDecimal
	var balance10 float64 = balance9 + interestGained10
	fmt.Printf("%-10s%10.2f%15.2f%15.2f\n", "10", initialValueFloat, interestGained10, balance10)

	fmt.Println("\nDone.")

}
