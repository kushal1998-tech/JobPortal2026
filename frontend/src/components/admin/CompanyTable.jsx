
import React, { useEffect, useState } from 'react'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '../ui/table'

import { Avatar, AvatarImage } from '../ui/avatar'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { MoreHorizontal, Edit2 } from 'lucide-react'
import { useSelector } from 'react-redux'
import useFetchAllCompany from '../../hooks/useFetchAllCompany'
import { useNavigate } from 'react-router-dom'

const CompanyTable = () => {

    // Fetch all companies
    useFetchAllCompany()

    // Get companies and search text from Redux
    const { companies = [], searchCompanyByText = "" } = useSelector(
        store => store.company || {}
    )

    // Filtered companies state
    const [filterCompany, setFilterCompany] = useState([])
    const navigate=useNavigate()

    // Filter companies by name
    useEffect(() => {

        const filteredCompany = companies.filter((company) => {

            if (!searchCompanyByText) {
                return true
            }

            return company?.companyName
                ?.toLowerCase()
                .includes(searchCompanyByText.toLowerCase())

        })

        setFilterCompany(filteredCompany)

    }, [companies, searchCompanyByText])

    return (
        <div>
            <Table>
                <TableCaption>List of Companies</TableCaption>

                <TableHeader>
                    <TableRow>
                        <TableHead>Logo</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>

                    {filterCompany.length === 0 ? (

                        <TableRow>
                            <TableCell colSpan={4} className="text-center">
                                Company not found...
                            </TableCell>
                        </TableRow>

                    ) : (

                        filterCompany.map((company) => (

                            <TableRow key={company._id}>

                                <TableCell>
                                    <Avatar>
                                        <AvatarImage src={company.logo || ''} />
                                    </Avatar>
                                </TableCell>

                                <TableCell>
                                    {company.companyName}
                                </TableCell>

                                <TableCell>
                                    {company.createdAt
                                        ? new Date(company.createdAt).toLocaleDateString()
                                        : 'N/A'}
                                </TableCell>

                                <TableCell className="text-right cursor-pointer">
                                    <Popover>
                                        <PopoverTrigger>
                                            <MoreHorizontal />
                                        </PopoverTrigger>

                                        <PopoverContent className="w-34">
                                            <div onClick={()=>navigate(`/admin/companies/${company._id}`)} className="flex items-center gap-2 w-fit cursor-pointer">
                                                <Edit2 className="w-4" />
                                                <span className="text-sm">
                                                    Edit
                                                </span>
                                            </div>
                                        </PopoverContent>
                                    </Popover>
                                </TableCell>

                            </TableRow>

                        ))
                    )}

                </TableBody>
            </Table>
        </div>
    )
}

export default CompanyTable


